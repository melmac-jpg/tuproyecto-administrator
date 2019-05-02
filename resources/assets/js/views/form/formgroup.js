/**
* Class FormGroupView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupView = Backbone.View.extend({
        el: '.container-group',
        templateActions: _.template( ( $('#actions-sub-question-tpl').html()  || '' ) ),
        events: {
            // 'click .add-group': 'onAddGroup'
        },
        parameters: {
            data: {},
			dataFilter: {}
        },

        /**
        * Constructor Method
        */
        initialize: function (opts) {
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extend parameters
			if(!_.isUndefined(opts) && _.isObject(opts.parameters)){
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Intance new model
            this.formQuestionModel = new app.FormQuestionModel();
            this.formQuestionsList = this.parameters.questions;

			// Events Listener
            this.listenTo( this.collection, 'add', this.addGroup );
            this.listenTo( this.collection, 'reset', this.addGroups );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);
            this.listenTo( this.collection, 'remove', this.onRemoved );

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        beforeRender: function () {
            //
        },

        /**
        * Fires before of run render function
        */
        afterRender: function () {
            //
        },

        /**
        * fires libraries js
        */
        ready: function () {
            // reload plugins
            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }
        },

        // Render reference views
        referenceViews: function () {
            //
        },

        // Add one group
        addGroup: function (groupModel) {
            // console.log('groupModel: ', groupModel);
            if($('#group-'+groupModel.get('codigo_grupo_pregunta_encuesta')).length == 0){
                var attributes = groupModel.toJSON();

                this.collectionQuestions = this.formQuestionsList.where({
                    codigo_grupo_pregunta_encuesta: groupModel.get('codigo_grupo_pregunta_encuesta')
                });

                var view = new app.FormGroupItemView({
                    id: "group-"+ groupModel.get('codigo_grupo_pregunta_encuesta'),
                    model: groupModel,
                    collection: this.collection,
                    parameters: _.extend({}, this.parameters, {questionsFilter: this.collectionQuestions})
                });
                this.$el.append( view.render().el );


                if( this.$el.parents('#page-'+groupModel.get('pagina_grupo_pregunta')).length == 0 && this.parameters.editable){
                    this.$('#group-'+groupModel.get('codigo_grupo_pregunta_encuesta')).after('<div class="add-page-question-container text-center">'+ this.templateActions(attributes) +'</div>');
                }
            }
        },

        // Add collection group
        addGroups: function () {
            this.$el.html('');
            this.collection.forEach( this.addGroup, this );
        },

        // Render buttons question
        onRenderButtons: function (e) {
            e.preventDefault();
            var base = $(e.target);
            base.html( this.templateActions() );
            this.$('.buttons-for-sub-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-sub-question').hide();
        },

        // Render groups initial
        onRenderGroups: function () {
            var _this = this;

            this.collection = new app.FormQuestionGroupsList();
            _.each(this.parameters.data['groups'], function(model){
                var group = new app.FormQuestionGroupModel(model);
                _this.addGroup(group);
            });
        },

        /**
        * Load spinner on the request
        */
        loadSpinner: function () {
            window.Misc.setSpinner( this.$el );
        },

        /**
        * response of the server
        */
        responseServer: function ( model, resp, opts ) {

            //complete proccess
            window.Misc.removeSpinner({
                'wrap': this.$el,
                'direct': false
            });
        },

        // Execute only removed model
        onRemoved: function () {
            this.responseServer();
        }
    });

})(jQuery, this, this.document);
