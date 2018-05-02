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
        // tagName: 'section',
        // templateGroup: _.template( ( $('#add-item-group-tpl').html()  || '' ) ),
        templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            // 'mouseenter .actions-question-container': 'onRenderButtons',
            // 'mouseleave .actions-question-container': 'onRemoveButtons',
            'click .add-group': 'onAddGroup'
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

			// Events Listener
            this.listenTo( this.collection, 'add', this.addGroup );
            this.listenTo( this.collection, 'reset', this.addGroups );
            this.listenTo( this.collection, 'request', this.loadSpinner );
			this.listenTo( this.collection, 'sync', this.responseServer);

            // Events listener custom
            this.on( 'beforeRender', this.beforeRender );
            this.on( 'afterRender', this.afterRender );
        },

        render: function () {
            // var attributes = this.model.toJSON();
            // console.log('attributes: ', attributes);
			// this.$el.html();

            // return this;
            // this.onRenderGroups();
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
            var view = new app.FormGroupItemView({
                id: "group-"+ groupModel.get('codigo_grupo_pregunta_encuesta'),
                model: groupModel,
                parameters: {
                    data: _.extend({}, this.parameters.data)
                }
            });
            this.$el.append( view.render().el );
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
            this.$('.buttons-for-question').show();
        },

        // Remove buttons question
        onRemoveButtons: function (e) {
            e.preventDefault();
            this.$('.buttons-for-question').hide();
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

        // Open modal view
        onAddGroup: function (e) {
            e.preventDefault();
            e.stopPropagation();

            // Init model
            this.formQuestionGroupModel = new app.FormQuestionGroupModel();

            this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
                this.collection.add(model);
            });

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: _.extend({}, this.parameters.data, { pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')}),
                    title: 'Agregar grupo'
                }
            });

            this.modalFormGroup.render();

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "nombre_grupo_pregunta_encuesta",
                minHeight: 50,
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('title-question-group'));

            // render editor
            ReactDOM.render(React.createElement(SimpleEditor, {
                content: this.formQuestionGroupModel,
                formCreate: this.$formModal,
                nameField: "desc_grupo_pregunta_encuesta",
                column: "col-md-12",
                previewHide: true
            }, null), document.getElementById('description-question-group'));
        }
    });

})(jQuery, this, this.document);
