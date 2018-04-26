/**
* Class FormGroupView extends of Backbone View
* @author TuProyecto || Desarrollador : @dortegon
* @link http://TuProyecto.com
*/

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {

    app.FormGroupView = Backbone.View.extend({
        el: '#add-item-page',
        // tagName: 'section',
        // templateGroup: _.template( ( $('#add-item-group-tpl').html()  || '' ) ),
        // templateActions: _.template( ( $('#actions-question-tpl').html()  || '' ) ),
        events: {
            'click .add-group': 'onAddGroup'
            // 'mouseenter .actions-question-container': 'onRenderButtons',
            // 'mouseleave .actions-question-container': 'onRemoveButtons',
            // 'click .add-question': 'onModalQuestion'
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
			// this.listenTo( this.model, 'change', this.render );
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
			// this.$el.html(  );
            this.referenceViews();
			return this;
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
            this.onRenderGroups();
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
            this.$wrapperGroups = this.$('.container-group');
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

            _.each(this.parameters.data['groups'], function(model){
                console.log('model: ', model);
                var group = new app.FormQuestionGroupModel(model);
                _this.addGroup(group);
            });
        },

        // Add one group
        addGroup: function (group) {
            console.log('group:', group);
            var list = _.where(this.parameters.data['questions'], {codigo_grupo_pregunta_encuesta: group.get('codigo_grupo_pregunta_encuesta')}),
                view = new app.FormGroupItemView({
    				model: group,
                    // collection: this.formQuestionsList,
                    parameters: {
                        data: {
                            version: this.parameters.data['version']
                        }
                    }
    			});
console.log('view: ', this.$wrapperGroups);
            this.$wrapperGroups.append( view.render().el );

            // this.formQuestionsList.set(list, {reset: true});
        },

        // Add collection group
        addGroups: function () {
            this.$wrapperGroups.html('');
            this.collection.forEach( this.addGroup, this );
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

            this.listenToOnce( this.formQuestionGroupModel, 'change:pagina_grupo_pregunta', function (model) {
                this.collection.add(model);
            });

            this.modalFormGroup = new app.FormWindow({
                model: this.formQuestionGroupModel,
                parameters: {
                    template: _.template( ($('#form-modal-group-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.parameters.data['codigo_encuesta'],
                        pagina_grupo_pregunta: this.model.get('pagina_grupo_pregunta')
                    },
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
        },

        // Render modal for question
        onModalQuestion: function (e) {
            e.preventDefault();
            e.stopPropagation();

            this.modalQuestionForm = new app.QuestionFormWindow({
                model: this.formQuestionModel,
                parameters: {
                    template: _.template( ($('#form-options-question-tpl').html() || '') ),
                    data: {
                        codigo_encuesta: this.model.get('codigo_encuesta'),
                        codigo_version_encuesta: this.parameters.data['version'],
                        codigo_grupo_pregunta_encuesta: this.model.get('codigo_grupo_pregunta_encuesta')
                    }
                }
            });

            this.modalQuestionForm.render();
        }
    });

})(jQuery, this, this.document);
